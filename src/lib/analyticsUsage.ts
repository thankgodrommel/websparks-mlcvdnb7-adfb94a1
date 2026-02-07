import { trackPageView, trackEvent, identifyUser } from '../../analytics';
import { ANALYTICS_CONFIG } from '../ownanalyticsconfig';

export const trackHomePageView = () => {
  trackPageView('Home Page', {
    page_name: 'home',
    page_url: window.location.href,
    timestamp: Date.now()
  }).catch(() => {});
};

export const trackLoginAttempt = (status: string) => {
  trackEvent('login_attempt', {
    status: status,
    page_url: window.location.href,
    timestamp: Date.now()
  }).catch(() => {});
};

export const trackReceiptCreated = (receiptNumber: string, amount: number) => {
  trackEvent('receipt_created', {
    receipt_number: receiptNumber,
    amount: amount,
    page_url: window.location.href,
    timestamp: Date.now()
  }).catch(() => {});
};

export const trackReceiptPrinted = (receiptNumber: string, amount: number) => {
  trackEvent('receipt_printed', {
    receipt_number: receiptNumber,
    amount: amount,
    page_url: window.location.href,
    timestamp: Date.now()
  }).catch(() => {});
};

export const identifyUserOnLogin = (userData: { email: string; name: string; login_method: string }) => {
  identifyUser(ANALYTICS_CONFIG.VITE_ANALYTICS_USER_ID.toString(), {
    distinctId: 'admin-user',
    email: userData.email,
    name: userData.name,
    login_method: userData.login_method,
    page_url: window.location.href,
    timestamp: Date.now()
  }).catch(() => {});
};
