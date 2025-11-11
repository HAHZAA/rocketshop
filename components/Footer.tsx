import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from './Icons';
import { useData } from '../context/DataContext';

const Footer: React.FC = () => {
    const { settings } = useData();

    const socialLinks = [
        { name: 'Facebook', href: settings.socialLinks?.facebook || '#', icon: <Icons.FacebookIcon className="w-6 h-6" /> },
        { name: 'Instagram', href: settings.socialLinks?.instagram || '#', icon: <Icons.InstagramIcon className="w-6 h-6" /> },
        { name: 'TikTok', href: settings.socialLinks?.tiktok || '#', icon: <Icons.TikTokIcon className="w-6 h-6" /> },
        { name: 'YouTube', href: settings.socialLinks?.youtube || '#', icon: <Icons.YouTubeIcon className="w-6 h-6" /> },
        { name: 'WhatsApp', href: settings.socialLinks?.whatsapp ? `https://wa.me/${settings.socialLinks.whatsapp.replace(/\D/g, '')}` : '#', icon: <Icons.WhatsAppIcon className="w-6 h-6" /> },
    ].filter(link => link.href !== '#');

    const paymentIcons = [
        { name: 'Visa', icon: <Icons.VisaIcon className="h-6" /> },
        { name: 'Mastercard', icon: <Icons.MastercardIcon className="h-6" /> },
        { name: 'PayPal', icon: <Icons.PaypalIcon className="h-6" /> },
        { name: 'Apple Pay', icon: <Icons.ApplePayIcon className="h-6" /> },
        { name: 'Google Pay', icon: <Icons.GooglePayIcon className="h-6" /> },
    ];

    const LinkColumn: React.FC<{ title: string; links: { name: string; to: string }[] }> = ({ title, links }) => (
        <div>
            <h3 className="font-poppins font-semibold text-white uppercase tracking-wider">{title}</h3>
            <ul className="mt-4 space-y-3">
                {links.map(link => (
                    <li key={link.name}>
                        <Link to={link.to} className="text-gray-400 hover:text-white transition-colors duration-200">
                            {link.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <footer className="bg-[#2C3E50] text-gray-300 border-t border-gray-800">
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    <LinkColumn
                        title="About Us"
                        links={[
                            { name: 'About Us', to: '#' },
                            { name: 'Privacy Policy', to: '/policy/privacy-policy' },
                            { name: 'Shipping & Delivery', to: '/policy/shipping-policy' },
                            { name: 'Return Policy', to: '/policy/refund-policy' },
                        ]}
                    />
                    <LinkColumn
                        title="Customer Service"
                        links={[
                            { name: 'Contact Us', to: '#' },
                            { name: 'FAQ', to: '#' },
                            { name: 'Track Order', to: '#' },
                            { name: 'Payment Options', to: '#' },
                        ]}
                    />
                    <div>
                        <h3 className="font-poppins font-semibold text-white uppercase tracking-wider">Follow Us</h3>
                        <div className="mt-4 flex space-x-4">
                            {socialLinks.map(social => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 hover:text-magenta hover:scale-110 transform transition-all duration-300"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="font-poppins font-semibold text-white uppercase tracking-wider">Payment Methods</h3>
                        <div className="mt-4 flex flex-wrap gap-2 items-center">
                            {paymentIcons.map(payment => (
                                <div key={payment.name} className="bg-white rounded-md p-1 flex items-center justify-center" title={payment.name}>
                                    {payment.icon}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-700">
                <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} {settings.storeName}. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
