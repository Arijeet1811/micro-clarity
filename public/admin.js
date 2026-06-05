document.addEventListener("DOMContentLoaded", async() => {
    const overlay = document.querySelector("#heatmap-overlay");

    if (!overlay) {
        console.error("Error: Heatmap overlay element not found!");
        return;
    }
    try{
        const response = await fetch("/api/analytics");
        const data = await response.json();
        if(response.ok){
            console.log("Analytics data received:", data);
        }else{
            console.error("Error fetching analytics:", data.error);
        }
        const allClicks = data.clicks || [];
        allClicks.forEach(click => {
            const dot = document.createElement("div");
            dot.className = "click-dot";

            dot.style.left = `${click.x}px`;
            dot.style.top = `${click.y}px`;

            dot.title = `Element: ${click.element} (X: ${click.x}, Y: ${click.y})`
            overlay.appendChild(dot);
        });

    } catch (error) {
        console.error("Error:", error);
    }
});
    