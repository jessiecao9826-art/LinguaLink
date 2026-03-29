import styles from './TranslatorInput.module.css';

interface TranslatorInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export default function TranslatorInput({ value, onChange, placeholder }: TranslatorInputProps) {
  return (
    <textarea
      className={styles.textarea}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={5}
    />
  );
}