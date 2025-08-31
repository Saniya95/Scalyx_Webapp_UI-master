import { toAbsoluteUrl } from '@/lib/helpers';

export const CRM_MENU = [
  { 
    title: 'Pipeline', 
    path: '/crm/pipeline', 
    icon: toAbsoluteUrl(`/media/app/crm/pipeline.svg`),
    size: 20 ,
    activePath: '/crm/pipeline'
  },
  { 
    title: 'Reporting', 
    path: '/crm/reporting', 
    icon: toAbsoluteUrl(`/media/app/crm/reporting.svg`) ,
    size: 16
  },
  { 
    title: 'Contacts', 
    path: '/crm/contacts', 
    icon: toAbsoluteUrl(`/media/app/crm/contacts.svg`) 
  },
  { 
    title: 'Marketing', 
    path: '/crm/quotes', 
    icon: toAbsoluteUrl(`/media/app/crm/marketing.svg`) 
  },
  { 
    title: 'Incoming', 
    path: '/crm/settings', 
    icon: toAbsoluteUrl(`/media/app/crm/incoming.svg`) 
  },
];