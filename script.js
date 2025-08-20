 const body = document.body;
        const themeToggle = document.createElement('button');
        themeToggle.innerText = 'Toggle Dark Mode';
        themeToggle.style.position = 'fixed';
        themeToggle.style.top = '10px';
        themeToggle.style.right = '10px';
        body.appendChild(themeToggle);
    
        themeToggle.addEventListener('click', function() {
            body.classList.toggle('dark-mode');
    
            if (body.classList.contains('dark-mode')) {
                themeToggle.innerText = 'Toggle Light Mode';
            } else {
                themeToggle.innerText = 'Toggle Dark Mode';
            }
        });
    
        function setTheme() {
            if (localStorage.getItem('theme') === 'dark') {
                body.classList.add('dark-mode');
                themeToggle.innerText = 'Toggle Light Mode';
            } else {
                body.classList.remove('dark-mode');
                themeToggle.innerText = 'Toggle Dark Mode';
            }
        }
    
        setTheme();
    
        function toggleTheme() {
            body.classList.toggle('dark-mode');
            if (body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                themeToggle.innerText = 'Toggle Light Mode';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggle.innerText = 'Toggle Dark Mode';
            }
        }
    
        themeToggle.addEventListener('click', toggleTheme);
    
        const nav = document.querySelector('nav');
        const mobileMenuButton = document.createElement('button');
        mobileMenuButton.innerText = 'Menu';
        mobileMenuButton.classList.add('mobile-menu-button');
        header.appendChild(mobileMenuButton);
    
        mobileMenuButton.addEventListener('click', function() {
            nav.classList.toggle('mobile-menu-open');
        });
    
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-menu-open');
            });
        });
    
    
    
   