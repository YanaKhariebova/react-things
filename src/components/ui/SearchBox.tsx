import styles from "./SearchBox.module.css";

type SearchBoxProps = {
  label: string;
  onChange: (value: string) => void;
  placeholder: string;
  value: string;
};

export function SearchBox({
  label,
  onChange,
  placeholder,
  value,
}: SearchBoxProps) {
  return (
    <label className={styles.searchBox}>
      <span className={styles.label}>{label}</span>
      <input
        className={styles.input}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}
