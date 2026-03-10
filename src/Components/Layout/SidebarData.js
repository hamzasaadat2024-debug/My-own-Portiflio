import {
  HiOutlineHome,
  HiOutlineFolder,
  HiOutlineHeart,
  HiOutlineUser,
  HiOutlineShoppingBag,
  HiOutlineDocumentText,
  HiOutlineMail,
  HiOutlineBookmark,
} from 'react-icons/hi';

export const sidebarLinks = [
  { label: 'Home',
     icon: HiOutlineHome, 
     path: '/' },
  { label: 'Projects', 
    icon: HiOutlineFolder,
     path: '/projects' },
  { label: 'Services', icon: HiOutlineHeart, path: '/services' },
  { label: 'About', icon: HiOutlineUser, path: '/about' },
  { label: 'Buy Designs', icon: HiOutlineShoppingBag, path: '/buy' },
  { label: 'Blogs', icon: HiOutlineDocumentText, path: '/blogs' },
  { label: 'Contact', icon: HiOutlineMail, path: '/contact' },
  { label: 'Bookmark', icon: HiOutlineBookmark, path: '/bookmark' },
];


