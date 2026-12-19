# Démo locale : comptes en mémoire et clé temporaire, renouvelée au démarrage.
# Dépendances : fastapi, httpx, pwdlib[argon2], PyJWT, python-multipart
import secrets
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.testclient import TestClient
from pwdlib import PasswordHash

app = FastAPI()
bearer = OAuth2PasswordBearer(tokenUrl="token")
hasher = PasswordHash.recommended()
signing_key = secrets.token_bytes(32)
demo_password = secrets.token_urlsafe(16)
users = {"alice": hasher.hash(demo_password)}
dummy_hash = hasher.hash(secrets.token_urlsafe(16))


def unauthorized():
    return HTTPException(401, "Authentification refusée", headers={"WWW-Authenticate": "Bearer"})


@app.post("/token")
def login(form: OAuth2PasswordRequestForm = Depends()):
    stored = users.get(form.username)
    if not hasher.verify(form.password, stored or dummy_hash) or stored is None:
        raise unauthorized()
    expires = datetime.now(timezone.utc) + timedelta(minutes=15)
    token = jwt.encode({"sub": form.username, "exp": expires}, signing_key, algorithm="HS256")
    return {"access_token": token, "token_type": "bearer"}


@app.get("/me")
def me(token: str = Depends(bearer)):
    try:
        claims = jwt.decode(token, signing_key, algorithms=["HS256"],
                            options={"require": ["sub", "exp"]})
    except jwt.InvalidTokenError:
        raise unauthorized() from None
    if claims["sub"] not in users:
        raise unauthorized()
    return {"username": claims["sub"]}


client = TestClient(app)
if __name__ == "__main__":
    response = client.post("/token", data={"username": "alice", "password": demo_password})
    assert response.status_code == 200
    token = response.json()["access_token"]
    profile = client.get("/me", headers={"Authorization": f"Bearer {token}"})
    assert profile.status_code == 200
    print(profile.json())
    assert client.post("/token", data={"username": "alice", "password": "incorrect"}).status_code == 401
    assert client.get("/me").status_code == 401
    assert client.get("/me", headers={"Authorization": "Bearer alice"}).status_code == 401
    print("Connexion réussie et refus vérifiés.")
