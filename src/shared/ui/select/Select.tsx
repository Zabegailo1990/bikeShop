import { useState } from 'react';
import { Select as SelectBase } from '@base-ui/react/select';
import { Icon } from '../icon';
import { styles } from './styles';
import type { SelectProps } from './types';

export function Select({ options, classNames, unstyled, placeholder, valueDefault }: SelectProps) {
    const tw = styles({ unstyled });

    const [selectedValue, setSelectedValue] = useState<string | null>(valueDefault ?? null);
    const selectedIcon = options.find((item) => item.value === selectedValue)?.icon ?? null;

    return (
        <div className={tw.base({ class: classNames?.base })}>
            <SelectBase.Root
                items={options}
                modal={false}
                defaultValue={selectedValue}
                onValueChange={setSelectedValue}
            >
                <SelectBase.Trigger className={tw.trigger({ class: classNames?.trigger })}>
                    <div className={tw.triggerRow({ class: classNames?.triggerRow })}>
                        {selectedIcon && (
                            <Icon
                                className={tw.itemIcon({ class: classNames?.itemIcon })}
                                name={selectedIcon}
                            />
                        )}

                        <SelectBase.Value
                            className={tw.placeholder({ class: classNames?.placeholder })}
                            placeholder={placeholder}
                        />
                    </div>
                    <SelectBase.Icon>
                        <Icon
                            className={tw.triggerIcon({ class: classNames?.triggerIcon })}
                            name="arrow-down"
                            color="light"
                        />
                    </SelectBase.Icon>
                </SelectBase.Trigger>
                <SelectBase.Portal>
                    <SelectBase.Positioner
                        className={tw.positioner({ class: classNames?.positioner })}
                        sideOffset={5}
                    >
                        <SelectBase.Popup className={tw.popup({ class: classNames?.popup })}>
                            <SelectBase.List className={tw.list({ class: classNames?.list })}>
                                {options.map(({ label, value, icon }) => (
                                    <SelectBase.Item
                                        className={tw.item({ class: classNames?.item })}
                                        key={value}
                                        value={value}
                                    >
                                        {icon && (
                                            <Icon
                                                className={tw.itemIcon({ class: classNames?.itemIcon })}
                                                name={icon}
                                            />
                                        )}
                                        <SelectBase.ItemText className={tw.itemText({ class: classNames?.itemText })}>{label}</SelectBase.ItemText>
                                    </SelectBase.Item>
                                ))}
                            </SelectBase.List>
                        </SelectBase.Popup>
                    </SelectBase.Positioner>
                </SelectBase.Portal>
            </SelectBase.Root>
        </div>
    );
}
