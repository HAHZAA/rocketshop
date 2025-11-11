import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeftIcon } from './Icons';

const policyContent: { [key: string]: { title: string, content: string } } = {
  'privacy-policy': { title: 'Privacy Policy', content: 'Your privacy is important to us. It is RocketShop\'s policy to respect your privacy regarding any information we may collect from you across our website, and other sites we own and operate. (Placeholder Content)' },
  'terms-of-service': { title: 'Terms of Service', content: 'By accessing the website at RocketShop, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. (Placeholder Content)' },
  'refund-policy': { title: 'Refund Policy', content: 'We have a 30-day return policy, which means you have 30 days after receiving your item to request a return. To be eligible for a return, your item must be in the same condition that you received it, unworn or unused, with tags, and in its original packaging. (Placeholder Content)' },
  'shipping-policy': { title: 'Shipping Policy', content: 'All orders are processed within 1 to 3 business days (excluding weekends and holidays) after receiving your order confirmation email. You will receive another notification when your order has shipped. (Placeholder Content)' }
};

const PolicyPage: React.FC = () => {
  const { policyName } = useParams<{ policyName: string }>();
  const content = policyName ? policyContent[policyName] : null;

  return (
    <div className="container mx-auto p-8 min-h-[60vh]">
      <div className="mb-4">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors group">
            <ArrowLeftIcon className="w-5 h-5" />
            <span>Back to Home</span>
        </Link>
      </div>
      {content ? (
        <>
          <h1 className="text-3xl font-bold font-poppins mb-4 text-gray-900 dark:text-white">{content.title}</h1>
          <div className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
            <p>{content.content}</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
        </>
      ) : (
        <h1 className="text-3xl font-bold font-poppins mb-4 text-gray-900 dark:text-white">Page Not Found</h1>
      )}
    </div>
  );
};

export default PolicyPage;