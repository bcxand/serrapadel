import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Court {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
}

export interface Teacher {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  phone: string;
}

export interface HighlightItem {
  id: string;
  icon: React.ReactNode;
  text: string;
}