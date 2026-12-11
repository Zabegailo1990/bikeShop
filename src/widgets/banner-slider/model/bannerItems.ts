import type { BannerItem } from '../../../entities/banner/model/banner.types';
import { v4 as uuid } from 'uuid';
import BannerImg from '@/shared/assets/images/promo_pc.jpg';

export const BannerItems: BannerItem[] = [
    {
        id: uuid(),
        title: 'DOWNHILL BICYCLES',
        text: 'Save 40% only today',
        src: BannerImg,
    },
    {
        id: uuid(),
        title: 'DOWNHILL BICYCLES',
        text: 'Save 40% only today',
        src: BannerImg,
    },
    {
        id: uuid(),
        title: 'DOWNHILL BICYCLES',
        text: 'Save 40% only today',
        src: BannerImg,
    },
    {
        id: uuid(),
        title: 'DOWNHILL BICYCLES',
        text: 'Save 40% only today',
        src: BannerImg,
    },
    {
        id: uuid(),
        title: 'DOWNHILL BICYCLES',
        text: 'Save 40% only today',
        src: BannerImg,
    },
];
