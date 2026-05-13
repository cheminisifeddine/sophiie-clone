document.querySelectorAll('#cookieId').forEach((el) => el.remove());
            var s=document.createElement('script');s.type='text/javascript'; s.async=true;
            s.id = 'cookieId';
            s.src='https://cookie.bestfreecdn.com/storage/js/cookie-3404.js?ver=3';
            document.body.appendChild(s);