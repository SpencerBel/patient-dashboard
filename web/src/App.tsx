import { useState } from 'react';
import './App.css';

type Patient = {
  patient_id: string;
  age: string;
  sex: string;
  bmi: string;
  children: string;
  smoker: string;
  region: string;
  charges: string;
};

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

function Detail({ label, value }: {label: string; value: string | number}) {
  return (
    <div className="detail">
      <span className="label">{label}</span>
      <span className="value">{value}</span>
    </div>
  )
}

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

  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  function updateFilter(field: keyof PatientFilters, value: string | null) {
    setFilters(previous => ({ ...previous, [field]: value }));
  }

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (value != null) {
        params.append(key, value.toLocaleLowerCase());
      }
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`http://localhost:8080/api/patients/?${params.toString()}`);

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const data: Patient[] = await res.json();
      setPatients(data);
    } catch(err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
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

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="error">Error: {error}</p>}

      <ul className="results">
        {patients.map(patient => (
          <li key={patient.patient_id} className="card">
            <Detail label="ID" value={patient.patient_id} />
            <Detail label="Age" value={patient.age} />
            <Detail label="Sex" value={patient.sex} />
            <Detail label="BMI" value={patient.bmi} />
            <Detail label="Children" value={patient.children} />
            <Detail label="Smoker" value={patient.smoker} />
            <Detail label="Region" value={patient.region} />
            <Detail label="Charges" value={`$${patient.charges}`} />
          </li>
        ))}
      </ul>
    </>
  )
}

export default function App() {
  return (
    <>
      <PatientForm />
    </>
  )
}