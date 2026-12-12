import { useState } from 'react';

type PatientFilters = {
  patient_id: string | null;
  age: string | null;
  sex: string | null;
  bmi: string | null;
  children: string | null;
  smoker: string | null;
  region: string | null;
  charges: string | null;
};

// -------- Filter option that uses a text box --------

type FilterTextProps = {
  label: string;
  value: string | null;
  onChange: (value : string | null) => void;
}

function FilterText({label, value, onChange}: FilterTextProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const enteredValue = e.target.value;

    if (enteredValue == "") {
      onChange(null)
    } else {
      onChange(enteredValue);
    }
  }

  const inputValue = value === null ? "" : value;

  return (
    <label>
      {label}
      <input type="text" value={inputValue} onChange={handleChange}/>
    </label>
  )
}

// -------- Filter option that uses radio buttons --------

type FilterSelectProps = {
  label: string;
  options: string[];
  selected: string | null;
  onChange: (value: string | null) => void;
}

function FilterSelect({label, options, selected, onChange}: FilterSelectProps) {
  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const chosenValue = e.target.value;

    if (chosenValue == "") {
      onChange(null);
    } else {
      onChange(chosenValue);
    }
  }

  const selectValue = selected === null ? "" : selected;

  return (
    <label>
      {label}
      <select value={selectValue} onChange={handleChange}>
        <option value="">Any</option>
        {options.map(option => (
          <option key="option" value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

// -------- Main form to hold filters --------

function PatientForm() {
  const [filters, setFilters] = useState<PatientFilters>({
    patient_id: null,
    age: null,
    sex: null,
    bmi: null,
    children: null,
    smoker: null,
    region: null,
    charges: null
  })

  function updateFilter(field: keyof PatientFilters, value: string | null) {
    setFilters(previous => ({ ...previous, [field]: value }));
  }

  return (
    <form name="patient-select">
      <FilterText 
        label="Patient ID: "
        value={filters.patient_id}
        onChange={value => updateFilter("patient_id", value)}
      />

      <FilterText 
        label="Age: "
        value={filters.age}
        onChange={value => updateFilter("age", value)}
      />

      <FilterSelect 
        label="Sex: "
        options={["Male", "Female"]}
        selected={filters.sex}
        onChange={value => updateFilter("sex", value)}
      />
      
      <FilterText 
        label="BMI: "
        value={filters.bmi}
        onChange={value => updateFilter("bmi", value)}
      />

      <FilterSelect 
        label="Children: "
        options={["Yes", "No"]}
        selected={filters.children}
        onChange={value => updateFilter("children", value)}
      />

      <FilterSelect 
        label="Smoker: "
        options={["Yes", "No"]}
        selected={filters.smoker}
        onChange={value => updateFilter("smoker", value)}
      />

      <FilterSelect 
        label="Region: "
        options={["Northeast", "Northwest", "Southeast", "Southwest"]}
        selected={filters.region}
        onChange={value => updateFilter("region", value)}
      />

      <FilterText 
        label="Charges: "
        value={filters.charges}
        onChange={value => updateFilter("charges", value)}
      />
      
    </form>
  )
}

export default function App() {
  return (
    <>
      <PatientForm />
    </>
  )
}