import { type CheckboxProps, Checkbox } from '@mui/material';

const CustomCheckbox = (props: CheckboxProps) => {
    return (
        <Checkbox
            disableTouchRipple
            size='small'
            sx={{
                color: '#64748B',
                padding: '0',
                '&.Mui-checked': {
                    color: '#F57421',
                },
            }}
            {...props}
        />
    );
};

export default CustomCheckbox;


