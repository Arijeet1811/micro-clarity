container=document.querySelector(".container");
let clickedElements = [];
const sendAnalytics = async () => {
    if (clickedElements.length === 0) return;
    const dataToSend = [...clickedElements];
    clickedElements = [];
    try{
        const response = await fetch("/analytics", {
            method:"POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ clicks:  dataToSend }),
            keepalive: true
        });
    const data = await response.json();
    if(response.ok){
        console.log("Analytics sent successfully:", data);
    }else{
        console.error("Error sending analytics:", data.error);
    }
}
catch(error){
    console.error("Error:", error);
    alert("An error occurred while sending analytics.");
}}
document.addEventListener("click", async(e) => {
    const x = e.clientX;
    const y = e.clientY;
    const elementName=e.target.id || e.target.className || e.target.tagName;
    console.log(`Clicked at coordinates: (${x}, ${y}) on element: ${elementName}`);
    clickedElements.push({ x, y, element: elementName });
    console.log("Clicked elements history:", clickedElements);
    try{
        if (clickedElements.length >= 5 ){
        await sendAnalytics();
    }
    }
    catch(error){
        console.error("Error:", error);
        alert("An error occurred while tracking the click.");
        return;
    }
});

window.addEventListener("beforeunload", (e) => {
sendAnalytics();
});