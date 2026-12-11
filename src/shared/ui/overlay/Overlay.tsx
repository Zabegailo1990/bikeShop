import { styles } from './overlay.styles';
import { useEffect, useState } from 'react';

const tw = styles();


export const Overlay = () => {
    return <div className={tw.base()} />;
};
