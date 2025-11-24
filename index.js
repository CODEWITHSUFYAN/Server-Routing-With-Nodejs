const http = require("http");

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/html");

  let url = req.url.toLowerCase().replace(/\/+$/, '');
  if (url === '') url = '/';

  const style = `
  <style>
    * {margin:0;padding:0;box-sizing:border-box;font-family:"Poppins",Arial,sans-serif;}
    html, body {
      height:100%; width:100%;
      background: linear-gradient(-45deg,#4e54c8,#8f94fb,#6a11cb,#2575fc);
      background-size:400% 400%; animation: gradientBG 20s ease infinite;
      overflow-x:hidden; position:relative;
    }

    
    .blob { position:absolute; border-radius:50%; filter: blur(70px); opacity:0.2; animation: float 25s linear infinite;}
    .blob1{width:300px;height:300px;background:#ff6ec7;top:-50px;left:10%;animation-delay:0s;}
    .blob2{width:250px;height:250px;background:#42e695;top:200px;left:75%;animation-delay:5s;}
    .blob3{width:200px;height:200px;background:#f7b733;top:500px;left:40%;animation-delay:10s;}
    .blob4{width:350px;height:350px;background:#ff4b1f;top:700px;left:20%;animation-delay:15s;}
    .blob5{width:180px;height:180px;background:#6a11cb;top:900px;left:65%;animation-delay:20s;}
    @keyframes float {0%{transform:translateY(0) translateX(0);}50%{transform:translateY(-80px) translateX(30px);}100%{transform:translateY(0) translateX(0);}}

    nav {
      width:100%; background:rgba(255,255,255,0.15); padding:15px 50px;
      display:flex;justify-content:center;gap:30px;position:fixed;top:0;backdrop-filter:blur(12px);
      border-bottom:1px solid rgba(255,255,255,0.2); box-shadow:0 4px 10px rgba(0,0,0,0.2); z-index:1000;
      transition: background 0.3s, box-shadow 0.3s;
    }
    nav a{color:white;text-decoration:none;font-size:18px;padding:8px 16px;border-radius:12px;transition:all 0.3s ease;font-weight:500;}
    nav a:hover,.active{background:rgba(255,255,255,0.35);transform:scale(1.1);}

    .container { max-width:800px; margin:180px auto 50px; text-align:center; }

    h1.typewriter {
      font-size:48px; margin-bottom:15px; overflow:hidden; white-space:nowrap; border-right:4px solid rgba(255,255,255,0.75);
      width:0; animation: typewriter 3s steps(30) forwards;
    }
    .gradient-text {
      background: linear-gradient(45deg,#4e54c8,#8f94fb,#6a11cb,#2575fc);
      background-size:400% 400%; -webkit-background-clip:text; -webkit-text-fill-color:transparent;
      animation: gradientBG 10s ease infinite;
    }

    p{color:#f0f0f0;font-size:18px;margin-bottom:25px;line-height:1.6;}

    button{
      padding:10px 25px;font-size:16px;border:none;border-radius:12px;
      background:linear-gradient(45deg,#4e54c8,#8f94fb,#6a11cb,#2575fc);
      background-size:400% 400%; color:#fff; cursor:pointer;
      transition:all 0.4s ease; box-shadow:0 4px 12px rgba(0,0,0,0.2); animation:gradientBG 8s ease infinite;
      position:relative; overflow:hidden;
    }
    button::after{
      content:""; position:absolute; top:0; left:-100%; width:100%; height:100%; background:rgba(255,255,255,0.2);
      transition:0.4s; transform: skewX(-20deg);
    }
    button:hover::after{left:100%;}

    footer{
      width:100%; text-align:center; padding:12px 0; margin-top:50px;
      backdrop-filter:blur(10px); background:rgba(255,255,255,0.1); border-top:1px solid rgba(255,255,255,0.2);
      font-size:14px; color:white; animation:gradientBG 15s ease infinite;
    }

    .cards{display:flex;justify-content:center;gap:20px;flex-wrap:wrap;margin-top:50px;}
    .card{background:rgba(255,255,255,0.15);padding:25px;border-radius:20px;backdrop-filter:blur(12px);
      box-shadow:0 10px 25px rgba(0,0,0,0.2);width:200px;transition:transform 0.3s ease;}
    .card:hover{transform:translateY(-10px) scale(1.05);}

    @keyframes fadeIn{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
    @keyframes gradientBG{0%{background-position:0% 50%;}50%{background-position:100% 50%;}100%{background-position:0% 50%;}}
    @keyframes typewriter{from{width:0;}to{width:100%;}}
    @media(max-width:768px){.container{margin:150px 20px;} h1.typewriter{font-size:36px;}}
  </style>
  `;

  const navbar = `
    <nav>
      <a href="/" class="${url==='/'?'active':''}">Home</a>
      <a href="/about" class="${url==='/about'?'active':''}">About</a>
      <a href="/services" class="${url==='/services'?'active':''}">Services</a>
      <a href="/contact" class="${url==='/contact'?'active':''}">Contact</a>
    </nav>
  `;

  const footer = `
    <footer>
      <p>MyWebsite. All rights reserved. | Follow us on 
        <a href="#" style="color:white;margin:0 5px;text-decoration:none;">Twitter</a>
        <a href="#" style="color:white;margin:0 5px;text-decoration:none;">LinkedIn</a>
        <a href="#" style="color:white;margin:0 5px;text-decoration:none;">Instagram</a>
      </p>
    </footer>
  `;

  const featureCards = `
    <div class="cards">
      <div class="card"><h3>Fast</h3><p>Our service is lightning fast and reliable.</p></div>
      <div class="card"><h3>Secure</h3><p>Security is our top priority for every user.</p></div>
      <div class="card"><h3>Responsive</h3><p>Works perfectly on all devices.</p></div>
      <div class="card"><h3>Support</h3><p>We provide 24/7 customer support.</p></div>
    </div>
  `;

  const page = (title, heading, text="") => `
    <!DOCTYPE html>
    <html lang="en">
    <head><title>${title}</title>${style}</head>
    <body>
      <div class="blob blob1"></div>
      <div class="blob blob2"></div>
      <div class="blob blob3"></div>
      <div class="blob blob4"></div>
      <div class="blob blob5"></div>
      ${navbar}
      <div class="container">
        <h1 class="typewriter"><span class="gradient-text">${heading}</span></h1>
        ${text ? `<p>${text}</p>` : ""}
        <button onclick="alert('Button Clicked!')">Click Me</button>
        ${featureCards}
      </div>
      ${footer}
    </body>
    </html>
  `;

  if (url === '/') return res.end(page("Home", "Welcome To Home Page", "This is the main landing page."));
  if (url === '/about') return res.end(page("About", "Welcome To About Page", "Learn more about us here."));
  if (url === '/services') return res.end(page("Services", "Welcome To Services Page", "Check out our services."));
  if (url === '/contact') return res.end(page("Contact", "Welcome To Contact Page", "Get in touch with us."));

  res.end(page("404", "404 - Page Not Found", "Sorry, the page you are looking for doesn't exist."));
});

const port = 3000;
server.listen(port, () => console.log(`Server running at http://localhost:${port}`));
