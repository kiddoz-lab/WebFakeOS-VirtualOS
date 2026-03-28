const FrameUtils = {
    depth: 100,
    activeFrames: [],

    // The VS Code auto-complete made these comments... and i dont wanna delete them becuase they are funny... and... I added some too...
    spawn(title, icon, content) {
        // Generating a random ID because... it needs to be unique, right?
        const id = "v-frame-" + Math.random().toString(36).substr(2, 5);
        const f = document.createElement("div");
        f.className = "frame";
        f.id = id;
        
        // I dont know why this is here, but it works... so... if it works, it works.
        f.style.zIndex = this.depth++; 

        // Using those shiny SVGs... because... yESS
        // We BUILD the frame first so the buttons actually exist in the DORM when we assign their logic... I learned this the hard way, it was a nightmare ngl
        f.innerHTML = `
            <div class="frame-header">
                <div class="frame-meta">
                    <i class="ri-${icon}"></i>
                    <span>${title}</span>
                </div>
                <div class="frame-ops">
                    <div class="f-btn min-btn"><img src="assets/minimize.svg"></div>
                    <div class="f-btn max-btn"><img src="assets/maximize.svg"></div> 
                    <div class="f-btn close-btn"><img src="assets/close.svg"></div>
                </div>
            </div>
            <div class="frame-body">${content}</div>
        `; // chould have used html... but this is more... fun? I guess?

        // Injecting into the VirtualOS desktop... I like using appendChild, it makes me feel like a pro programmer... even though I suck
        document.getElementById("desktop").appendChild(f);
        this.initDrag(f);
        this.activeFrames.push(id);

        // --- BUTTON LOGIC SECTION --- I have bad memory I need this thing

        // (Must be down here so f.querySelector actually finds things!)

        // GO BIG or go home... literally...
        f.querySelector(".max-btn").onclick = () => {
            if (f.classList.contains("maximized")) {
                // Back to normal... boring size
                f.classList.remove("maximized");
                f.style.width = "480px"; 
                f.style.height = "320px";
                f.style.top = "100px";
                f.style.left = "100px";
            } else {
                // MAX POWER! 
                f.classList.add("maximized");
                f.style.width = "100vw";
                f.style.height = "calc(100vh - 40px)"; // Subtract taskbar height to... fit perfectly
                f.style.top = "0";
                f.style.left = "0";
            }
        };

        // Le frame: Goodbye, cruel world!
        f.querySelector(".close-btn").onclick = () => {
            f.style.transform = "scale(0.9) translateY(10px)";
            f.style.opacity = "0";
            setTimeout(() => {
                f.remove();
                this.activeFrames = this.activeFrames.filter(fid => fid !== id);
            }, 200);
        };

        // Hiding at the bottom, because its... something?
        f.querySelector(".min-btn").onclick = () => {
            f.style.transform = "translateY(100vh) scale(0.6)";
            f.style.opacity = "0";
            f.style.pointerEvents = "none";
        };

        // they clicked so... yes, show it again!
        f.onmousedown = () => {
            this.depth++;
            f.style.zIndex = this.depth;
        };
    },

    initDrag(el) {
        let x = 0, y = 0, ox = 0, oy = 0;
        const head = el.querySelector(".frame-header");

        head.onmousedown = (e) => {
            // If we are maximized, dragging is a bad idea... trust me I have tried, it breaks everything. So... no drag for you!
            if (el.classList.contains("maximized")) return;

            // If clicking buttons, uhh that section... no drag
            if (e.target.closest('.f-btn')) return;

            // PERFORMANCE BOOST: Temporarily kill the heavy blur and transitions while moving
            el.style.backdropFilter = "none";
            el.style.transition = "none";
            el.style.boxShadow = "0 10px 30px rgba(0,0,0,0.5)"; // Use a lighter shadow

            e.preventDefault();
            ox = e.clientX;
            oy = e.clientY;

            document.onmousemove = (e) => {
                e.preventDefault();
                x = ox - e.clientX;
                y = oy - e.clientY;
                ox = e.clientX;
                oy = e.clientY;
                
                el.style.top = (el.offsetTop - y) + "px";
                el.style.left = (el.offsetLeft - x) + "px";
            };

            document.onmouseup = () => {
                // Drag finished! Put the "Platinum" beauty back on.
                el.style.backdropFilter = "blur(25px) saturate(160%)";
                el.style.transition = "transform 0.4s cubic-bezier(0.1, 0.9, 0.2, 1), opacity 0.3s";
                el.style.boxShadow = "0 30px 80px rgba(0, 0, 0, 0.6)";

                document.onmousemove = null;
                document.onmouseup = null;
            };
        };
    }
};

window.FrameUtils = FrameUtils;