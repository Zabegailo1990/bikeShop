import { styles } from './social-links.styles';
import { SOCIALS } from '@/shared/config/socials';
import { Icon } from '@/shared/ui/icon';
import type { SocialLinksProps } from '../social.types';

export const SocialLinks = ({ className }: SocialLinksProps) => {
    const tw = styles();

    return (
        <div className={tw.base({ class: className })}>
            {SOCIALS.map((social, index) => (
                <a
                    href={social.link}
                    key={index}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Icon
                        className={tw.icon()}
                        name={social.name}
                        color="gray"
                    />
                </a>
            ))}
        </div>
    );
};
