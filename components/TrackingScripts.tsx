
import React, { useEffect } from 'react';
import { useData } from '../context/DataContext';

const TrackingScripts: React.FC = () => {
    const { trackingSettings } = useData();
    const { consentGiven, metaPixelId, tiktokPixelId, gtmId } = trackingSettings;

    useEffect(() => {
        if (consentGiven) {
            // Meta Pixel
            if (metaPixelId) {
                const script = document.createElement('script');
                script.id = 'meta-pixel-script';
                script.innerHTML = `
                    !function(f,b,e,v,n,t,s)
                    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)}(window, document,'script',
                    'https://connect.facebook.net/en_US/fbevents.js');
                    fbq('init', '${metaPixelId}');
                    fbq('track', 'PageView');
                `;
                document.head.appendChild(script);

                const noScript = document.createElement('noscript');
                noScript.innerHTML = `<img height="1" width="1" style="display:none"
                    src="https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1"/>`;
                document.head.appendChild(noScript);

                return () => {
                    document.getElementById('meta-pixel-script')?.remove();
                    noScript.remove();
                }
            }
        }
    }, [consentGiven, metaPixelId]);

    useEffect(() => {
        if (consentGiven) {
            // TikTok Pixel
            if (tiktokPixelId) {
                const script = document.createElement('script');
                script.id = 'tiktok-pixel-script';
                script.innerHTML = `
                  !function (w, d, t) {
                    w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
                    
                    ttq.load('${tiktokPixelId}');
                    ttq.page();
                  }(window, document, 'ttq');
                `;
                document.head.appendChild(script);

                 return () => {
                    document.getElementById('tiktok-pixel-script')?.remove();
                }
            }
        }
    }, [consentGiven, tiktokPixelId]);
    
     useEffect(() => {
        if (consentGiven) {
            // Google Tag Manager
            if (gtmId) {
                const script = document.createElement('script');
                script.id = 'gtm-script';
                script.innerHTML = `
                    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                    })(window,document,'script','dataLayer','${gtmId}');
                `;
                document.head.appendChild(script);

                const noScript = document.createElement('noscript');
                const iframe = document.createElement('iframe');
                iframe.src = `https://www.googletagmanager.com/ns.html?id=${gtmId}`;
                iframe.height = '0';
                iframe.width = '0';
                iframe.style.display = 'none';
                iframe.style.visibility = 'hidden';
                noScript.appendChild(iframe);
                document.body.insertBefore(noScript, document.body.firstChild);

                 return () => {
                    document.getElementById('gtm-script')?.remove();
                    noScript.remove();
                }
            }
        }
    }, [consentGiven, gtmId]);

    return null;
};

export default TrackingScripts;