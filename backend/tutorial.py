"""Recherche ciblée pour les questions autonomes sur les bases de Python."""
import re

# Ne pas détourner les relances ("dans cette boucle...") ni les sujets
# spécialisés ("boucle d'événements", "async for", etc.).
_BASIC_TOPIC = re.compile(
    r"(?:(?:comment |how to |how do i )?(?:faire|créer|creer|écrire|ecrire|utiliser|définir|"
    r"expliquer|create|write|use|make) |explique(?:-moi)? |exemple (?:de |d['’]))?"
    r"(?:(?:une?|des|les?|la|a|an) )?"
    r"(?P<topic>boucles?(?: for| while)?|(?:for |while )?loops?|for|while|"
    r"fonctions?|functions?|listes?|lists?|dictionnaires?|dictionar(?:y|ies)|classes?|class|conditions?|if)"
    r"(?: (?:en |in |avec )?python)?"
)


def python_tutorial(question: str, corpora: list[str] | None) -> tuple[str, str] | None:
    """Retourne la requête documentaire et la page du tutoriel, si non ambiguës."""
    text = " ".join(question.lower().split()).rstrip(" ?!.")
    if corpora and "python" not in corpora:
        return None
    if corpora != ["python"] and "python" not in text:
        return None
    match = _BASIC_TOPIC.fullmatch(text)
    if not match:
        return None
    topic = match["topic"]
    page = "controlflow"
    if "while" in topic:
        page, query = "introduction", "while loop condition Fibonacci example"
    elif topic.startswith(("fonct", "funct")):
        query = "def defining functions arguments return"
    elif topic.startswith("list"):
        page, query = "introduction", "lists indexing slicing append"
    elif topic.startswith("dict"):
        page, query = "datastructures", "dictionaries keys values"
    elif topic.startswith("class"):
        page, query = "classes", "class definition instance objects __init__"
    elif topic.startswith(("condition", "if")):
        query = "if statements elif else conditions"
    else:
        query = "for statement iterating over a sequence for i in range(5) print(i)"
    return f"Python tutorial {query}", f"tutorial/{page}.txt"


def basic_fastapi_login(question: str, corpora: list[str] | None) -> bool:
    """Réserve la démo aux demandes génériques, sans contrainte supplémentaire."""
    text = " ".join(question.lower().replace("-", " ").split()).rstrip(" ?!.")
    if corpora and "fastapi" not in corpora:
        return False
    if corpora != ["fastapi"] and "fastapi" not in text:
        return False
    return bool(re.fullmatch(
        r"(?:fastapi )?(?:(?:comment |how to |how do i )?"
        r"(?:faire|créer|creer|implémenter|fais|donne|montre|create|implement|make)(?: moi)? )?"
        r"(?:(?:un|une|a) )?(?:(?:système|systeme) de )?"
        r"(?:login|connexion|authentification|sign in)(?: system)?"
        r"(?: (?:avec |en |in |using |with )?(?:fastapi|python))?", text
    ))
