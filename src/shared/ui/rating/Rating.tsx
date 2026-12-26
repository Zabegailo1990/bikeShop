import type { RatingProps } from './types';
import { RadioGroup } from '@base-ui/react/radio-group';
import { Radio } from '@base-ui/react/radio';
import { Icon } from '@/shared/ui/icon';

export const Rating = ({ value, onChange, readOnly }: RatingProps) => {
    return (
        <RadioGroup
            className="flex items-center gap-x-1"
            value={String(value)}
            onValueChange={(val) => onChange?.(Number(val))}
            readOnly={readOnly}
        >
            {[1, 2, 3, 4, 5].map((star) => {
                const isFilled = star <= value;
                return (
                    <Radio.Root
                        key={star}
                        value={String(star)}
                        className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#ce4942] data-readonly:cursor-default"
                    >
                        <Icon
                            name="arrow-down"
                            className={`h-4 w-4 transition-colors ${isFilled ? 'fill-[#f5b223]' : 'fill-[#dcdcdc]'}`}
                        />
                    </Radio.Root>
                );
            })}
        </RadioGroup>
    );
};
