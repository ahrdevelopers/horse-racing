const LOG_SERVER_URL = 'https://ubg235.pages.dev/log';


self.addEventListener('fetch', event => {
    const req = event.request;
    if (!req.url.startsWith('http')) {
        return;
    }

    event.respondWith(
        fetch(req).then(res => {
            if (res.status === 404) {
                ClonerLog404(req.url);
            }
            return res;
        }).catch(err => {
            return Promise.reject(err);
        })
    );
});


function ClonerLog404(bad_url) {
    const payload = JSON.stringify({
        url: bad_url,
        timestamp: Date.now(),
    });

    fetch(LOG_SERVER_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: payload,
        keepalive: true,
    }).catch(() => {});
}
