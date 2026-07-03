// NetInsight Component Loader

async function loadComponent(id, file) {
    try {
        const response = await fetch(file);
        const html = await response.text();
        document.getElementById(id).innerHTML = html;
    } catch (err) {
        console.error("Cannot load:", file);
    }
}

window.onload = async () => {

    await loadComponent("navbar", "components/navbar.html");
    await loadComponent("hero", "components/hero.html");
    const threeScript = document.createElement("script");
    threeScript.src = "js/threeHero.js";
    document.body.appendChild(threeScript);
    // Load hero animation AFTER hero exists


    await loadComponent("technologies", "components/technologies.html");
    await loadComponent("problem", "components/problem.html");
    await loadComponent("features", "components/features.html");
    await loadComponent("architecture", "components/architecture.html");
    await loadComponent("dashboard", "components/dashboard.html");
    await loadComponent("workflow", "components/workflow.html");
    await loadComponent("statistics", "components/statistics.html");
    await loadComponent("team", "components/team.html");
    await loadComponent("cta", "components/cta.html");
    await loadComponent("footer", "components/footer.html");
};