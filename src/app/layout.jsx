import './globals.css'
import {themeConfig} from '../config/theme'
export const metadata={icons:{icon:'/algoforge/mark.svg'},title:'AlgoForge · Java practice by Aman Soni',description:'Practice Java algorithms, run code in your browser and revisit problems from the Love Babbar DSA sheet.'}
export default function Layout({children}){
  return <html lang="en" data-taste={themeConfig.taste}><body>{children}</body></html>
}
