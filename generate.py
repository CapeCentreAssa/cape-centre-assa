template = """
<!DOCTYPE html>
<html>
<head>
    <title>{title}</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<header>
    <h1>ASSA Cape Centre</h1>
    <nav>
        <a href="index.html">Home</a>
        <a href="about.html">About</a>
        <a href="activities.html">What We Do</a>
        <a href="join.html">Join</a>
        <a href="faq.html">FAQ</a>
    </nav>
</header>

<main>
    <h2>{heading}</h2>
    <p>{content}</p>
</main>

<footer>
    <p>© ASSA Cape Centre</p>
</footer>

</body>
</html>
"""

pages = [
    ("index.html", "Home", "Welcome", "Welcome to the ASSA Cape Centre."),
    ("about.html", "About", "About Us", "We promote astronomy outreach."),
    ("activities.html", "What We Do", "Our Activities", "Talks, stargazing, outreach."),
    ("join.html", "Join", "Join Us", "Become a member today."),
    ("faq.html", "FAQ", "FAQ", "Common questions answered.")
]

for filename, title, heading, content in pages:
    with open(filename, "w") as f:
        f.write(template.format(title=title, heading=heading, content=content))