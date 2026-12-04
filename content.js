chrome.storage.local.get(["totalPixelsScrolled"], (result) => {



    let totalPixelsScrolled = result.totalPixelsScrolled || 0
    
    let lastY = window.scrollY;


    window.addEventListener(
        "scroll",
        () => {
            const currentY = window.scrollY;

            totalPixelsScrolled += Math.abs(currentY - lastY)
            lastY = currentY

            chrome.storage.local.set({
                totalPixelsScrolled
            })
        },
        {
            passive: true
        }
    )
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area == "local" && changes.totalPixelsScrolled) {
            totalPixelsScrolled = changes.totalPixelsScrolled.newValue || 0;
        }
    })
})