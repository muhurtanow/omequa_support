import {
    Box,
    InputAdornment,
    OutlinedInput,
    Typography,
    type OutlinedInputProps,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

interface InputFieldProps extends OutlinedInputProps {
    label?: string;
    className?: string;
    placeholder?: string;
    labelClassName?: string;
    inputClassName?: string;
    type?: string;
    rows?: number;
    value?: string | number;
    onChange?: (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => void;
    icon?: React.ReactNode;
    iconPosition?: "start" | "end";
    onClear?: () => void;
    inputHeight?: string;
    disabled?: boolean;
    onKeyDown?:any,
}

const InputField: React.FC<InputFieldProps> = ({
    label,
    className,
    placeholder,
    labelClassName,
    inputClassName,
    type = "text",
    rows = 4,
    value,
    onChange = () => { },
    icon,
    iconPosition = "end",
    onClear,
    inputHeight = 40,
    disabled = false,
    onKeyDown
}) => {

    const showClearButton = Boolean(value && onClear);

    return (
        <Box className={`w-full ${className}`}>
            {label && (
                <Typography
                    className={`text-sm! font-medium! mb-2! ${labelClassName}`}
                >
                    {label}
                </Typography>
            )}
            <OutlinedInput
                type={type !== "textarea" ? type : undefined}
                fullWidth
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                disabled={disabled}
                className={`rounded-md! bg-white! text-sm! ${inputClassName}`}
                multiline={type === "textarea"}
                minRows={type === "textarea" ? rows : undefined}
                startAdornment={
                    icon && iconPosition === "start" ? (
                        <InputAdornment position="start" className="m-0! -mr-1!">{icon}</InputAdornment>
                    ) : undefined
                }
                endAdornment={
                    <InputAdornment position="end" className="m-0!">
                        {showClearButton ? (
                            <CloseIcon onClick={onClear} className="cursor-pointer w-4! h-4! pl-2" />
                        ) : icon && iconPosition === "end" ? (
                            icon
                        ) : null}
                    </InputAdornment>
                }
                sx={{
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#DDDDD8 !important",
                    },
                    "& .MuiInputBase-input": {
                        width: "100% !important",
                        ...(type !== "textarea" && {
                            height: inputHeight,
                            padding: "0 0 0 12px !important",
                        }),
                    },
                    ".MuiInputBase-root": {
                        paddingRight: '0 !important'
                    },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#DDDDD8 !important",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#4f46e5 !important",
                    },
                    "& input[type=number]": {
                        "&::-webkit-outer-spin-button, &::-webkit-inner-spin-button": {
                            WebkitAppearance: "none !important",
                        },
                    },
                }}
            />
        </Box>
    );
};

export default InputField;
