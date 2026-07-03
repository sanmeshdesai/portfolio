"use client";

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes'
import React from 'react'

const ThemeToggle = () => {


    const { theme, setTheme } = useTheme();

  return (
    <button onClick={()=> setTheme( theme === 'dark' ? 'light' : 'dark' )} className='rounded-full p-2'>
        { theme === 'dark' ? <Sun size={20} /> : <Moon size={20}/> }
    </button>
  );
}

export default ThemeToggle