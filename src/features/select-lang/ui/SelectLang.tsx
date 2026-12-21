import { Select } from '@/shared/ui/select';
import { LANGUAGES } from '../config/languages';
import { styles } from './styles';

export const SelectLang = () => {
    const tw = styles();

    return (
        <Select
            options={LANGUAGES}
            unstyled={true}
            valueDefault="germany"
            classNames={{
                trigger: tw.trigger(),
                triggerIcon: tw.triggerIcon(),
                placeholder: tw.placeholder(),
                list: tw.list(),
                item: tw.item(),
                itemIcon: tw.itemIcon(),
                itemText: tw.itemText(),
            }}
        />
    );
};
