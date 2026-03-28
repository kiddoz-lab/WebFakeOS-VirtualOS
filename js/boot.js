const Boot = {
    bar: document.getElementById("loading-bar"),
    console: document.getElementById("boot-console"),
    screen: document.getElementById("startup-screen"),

    async init() {
        this.log("VirtualOS Kernel v1.0.4-stable");
        this.log("Loading platinum software.");
        
        await this.loadStep("Loading System Architecture...", 15);
        await this.loadStep("Mounting /js/sm.js [System Manager]...", 35);
        
        this.log("Service: Pulse Engine check... OK");
        await this.loadStep("Mounting /js/FrameUtils.js [UI Engine]...", 60);
        
        this.log("Assets: Loading minimize.svg, maximize.svg, close.svg...");
        await this.loadStep("Injecting Virtualized Layer...", 85);
        
        this.log("User authentication completed.");
        await this.loadStep("Launching VirtualOS...", 100);

        this.finish();
    },

    log(text) {
        const line = document.createElement("div");
        line.style.marginBottom = "2px";
        line.innerText = `[OK] ${text}`;
        this.console.appendChild(line);
        

        if (this.console.children.length > 5) {
            this.console.removeChild(this.console.firstChild);
        }
    },

    loadStep(msg, percent) {
        return new Promise(resolve => {
            this.log(msg);
            if (this.bar) this.bar.style.width = percent + "%";
            

            const delay = Math.floor(Math.random() * 400) + 300;
            setTimeout(resolve, delay);
        });
    },

    finish() {
        setTimeout(() => {

            this.screen.style.opacity = "0";
            this.screen.style.filter = "blur(20px)";
            
            setTimeout(() => {
                this.screen.style.display = "none";
                

                if (window.SM) {
                    window.SM.init();
                } else {
                    console.error("VirtualOS Error: SM.js not found in memory.");
                }
            }, 800);
        }, 500);
    }
};

window.addEventListener("DOMContentLoaded", () => Boot.init());