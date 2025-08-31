import {
    CircleGauge,
    LayoutDashboard,
    Newspaper,
    Users as PeopleIcon,
    Settings,
    ShoppingCart,
    SquaresExclude,
    UserCog,
} from 'lucide-react';
import { type MenuConfig } from './types';

export const MENU_MEGA_MOBILE: MenuConfig = [
    { title: 'Dashboard', path: '#' , icon : LayoutDashboard },
    {
        title: 'Inventory',
        path: '#',
        icon: SquaresExclude
    },
    {
        title: 'Customers',
        path : '/customers',
        icon: PeopleIcon
    },
    {
        title: 'Suppliers',
    path: '/suppliers',
        icon: UserCog
    },
    {
        title: 'CRM',
        path: '#',
        icon: CircleGauge
    },
    {
        title: 'Reporting',
        path: '#',
        icon: Newspaper
    },
    {
        title: 'Quotes & Buys ',
        path: '#',
        icon: ShoppingCart
    },
    {
        title: 'Settings',
        path: '#',
        icon: Settings
    },
];

export const MENU_MEGA: MenuConfig = [
    { title: 'Dashboard', path: '#' },
    {
        title: 'Inventory',
        path: '#'
    },
    {
        title: 'Customers',
        path : '/customers'
    },
    {
        title: 'Suppliers',
    path: '/suppliers'
    },
    {
        title: 'CRM',
        path: '/crm/pipeline',
        activePath: '/crm'
    },
    {
        title: 'Reporting',
        path: '#'
    },
    {
        title: 'Quotes & Buys',
        path: '#'
    },
    {
        title: 'Settings',
        path: '#'
    },
    {
        title: 'Staff Management',
        path: '#'
    },
    {
        title: 'Receiving',
        path: '#'
    },
    {
        title: 'Shipping',
        path: '#'
    },
    {
        title: 'Loyalty Program',
        path: '#'
    },
    {
        title: 'Work Order',
        path: '#'
    },
    {
        title: 'Agreements',
        path: '#'
    },
    {
        title: 'Price Management',
        path: '#'
    },
    {
        title: 'E-Queue',
        path: '#'
    },
    {
        title: 'Supplier Portal',
        path: '#'
    },
];