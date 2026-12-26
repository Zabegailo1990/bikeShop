export interface RatingProps {
    value: number;
    onChange?: (value: number) => void;
    readOnly?: boolean;
}