const SM = {
    clock: document.getElementById("clock"),
    date: document.getElementById("date"),
    temp: document.getElementById("weather-temp"),
    news: document.getElementById("news-feed"),

    init() {
        // its alive. Launching services...
        console.log("SM: launching Real-Time Services...");
        
        this.updatePulse();
        setInterval(() => this.updatePulse(), 1000);

        this.syncWeather();
        setInterval(() => this.syncWeather(), 600000); 

        this.syncNews();
        setInterval(() => this.syncNews(), 1800000); 
    },

    updatePulse() {
        const now = new Date();
        
        // Making sure the clock looks professional and cool
        const h = now.getHours().toString().padStart(2, '0');
        const m = now.getMinutes().toString().padStart(2, '0');
        if(this.clock) this.clock.innerText = `${h}:${m}`;
        
        const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        if(this.date) this.date.innerText = now.toLocaleDateString('en-GB', options).replace(/\//g, ' | ');
    },

    async syncWeather() {
        try {
            // Asking the clouds for the temperature... 
            const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=13.08&longitude=80.27&current_weather=true");
            const data = await response.json();
            const celsius = Math.round(data.current_weather.temperature);
            
            if(this.temp) this.temp.innerText = `${celsius}°C`;
            console.log("SM: Weather synced successfully.");
        } catch (err) {
            console.error("SM: Weather sync failed.", err);
        }
    },

    async syncNews() {
        try {
            // Fetching the world's drama for everyone to see!
            const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://www.theverge.com/rss/index.xml");
            const data = await response.json();
            
            // Sending the full article objects to the rotator
            this.rotateNews(data.items);
        } catch (err) {
            if(this.news) this.news.innerText = "VirtualOS: News Feed Offline.";
        }
    },

    rotateNews(articles) {
        let i = 0;
        const updateLine = () => {
            if(this.news) {
                this.news.style.opacity = "0";
                setTimeout(() => {
                    const item = articles[i];
                    this.news.innerText = item.title;
                    this.news.style.opacity = "1";
                    
                    // Clicking text now triggers a frame spawn! yay!!!
                    this.news.onclick = () => this.openArticle(item);
                    
                    i = (i + 1) % articles.length;
                }, 500);
            }
        };
        updateLine();
        setInterval(updateLine, 15000); 
    },
openArticle(data) {
 
        const cleanDesc = data.description.replace(/<[^>]*>?/gm, '');
        
        const content = `
            <div class="news-reader">
                <img src="${data.enclosure.link || data.thumbnail}" style="width:100%; border-radius:4px; margin-bottom:20px; border: 1px solid var(--border);">
                
                <h2 style="color:var(--accent); font-size:20px; margin-bottom:12px; font-family:var(--font-ui); line-height:1.4;">${data.title}</h2>
                
                <p style="font-size:14px; line-height:1.6; color:rgba(255,255,255,0.8); font-family:var(--font-ui); margin-bottom:20px;">${cleanDesc}</p>
                
                <a href="${data.link}" target="_blank" class="news-link">READ FULL STORY ON THE VERGE →</a>
            </div>
        `;

        if (window.FrameUtils) {
            window.FrameUtils.spawn("VirtualOS | News", "newspaper-line", content);
        }
    }
};

window.SM = SM;