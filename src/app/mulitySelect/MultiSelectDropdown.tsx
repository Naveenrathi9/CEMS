import React, { useState, useRef, useEffect } from "react";

const multiOptions = [
  { label: "Head", value: "injury" },
  { label: "Fracture", value: "fracture" },
  { label: "Burn", value: "burn" },
  { label: "Sprain", value: "sprain" },
];

const simpleOptions = [
  { label: "Low", value: "low" },
  { label: "Medium", value: "medium" },
  { label: "High", value: "high" },
];

const MultiSelectTableForm = () => {
  const [rows, setRows] = useState([
    { severity: "", injuries: [] as string[], isOpen: false },
  ]);
  const dropdownRefs = useRef<(HTMLTableCellElement | null)[]>([]);

  const handleOptionToggle = (rowIndex: number, value: string) => {
    setRows((prevRows) =>
      prevRows.map((row, index) =>
        index === rowIndex
          ? {
              ...row,
              injuries: row.injuries.includes(value)
                ? row.injuries.filter((v) => v !== value)
                : [...row.injuries, value],
            }
          : row
      )
    );
  };

  const handleSeverityChange = (rowIndex: number, value: string) => {
    setRows((prevRows) =>
      prevRows.map((row, index) =>
        index === rowIndex ? { ...row, severity: value } : row
      )
    );
  };

  const toggleDropdown = (index: number) => {
    setRows((prevRows) =>
      prevRows.map((row, i) =>
        i === index
          ? { ...row, isOpen: !row.isOpen }
          : { ...row, isOpen: false }
      )
    );
  };

  const handleClickOutside = (event: MouseEvent) => {
    dropdownRefs.current.forEach((ref, index) => {
      if (ref && !ref.contains(event.target as Node)) {
        setRows((prevRows) =>
          prevRows.map((row, i) =>
            i === index ? { ...row, isOpen: false } : row
          )
        );
      }
    });
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const addRow = () => {
    setRows([...rows, { severity: "", injuries: [], isOpen: false }]);
  };

  const deleteRow = (index: number) => {
    setRows((prevRows) => prevRows.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full">
      <table className="w-100 bg-white border border-gray-300 rounded">
        <thead className="bg-gray-bg-light">
          <tr>
            <th className="text-left px-4 py-2 border">Body Part</th>
            <th className="text-left px-4 py-2 border">Nature of Injury</th>
            <th className="text-center px-4 py-2 border">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {/* Body Part Dropdown */}
              <td className="px-4 py-2 border">
                <select
                  value={row.severity}
                  onChange={(e) => handleSeverityChange(index, e.target.value)}
                  className="w-full border px-4 py-2 rounded bg-white"
                >
                  <option value="">Body Part</option>
                  {simpleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </td>

              {/* Nature of Injury Multi-select */}
              <td
                className="px-4 py-2 border relative"
                ref={(el) => (dropdownRefs.current[index] = el)}
              >
                <div
                  onClick={() => toggleDropdown(index)}
                  className="border px-4 py-2 rounded cursor-pointer bg-white"
                >
                  {row.injuries.length > 0
                    ? multiOptions
                        .filter((o) => row.injuries.includes(o.value))
                        .map((o) => o.label)
                        .join(", ")
                    : "Select options"}
                </div>

                {row.isOpen && (
                  <div className="absolute z-10 w-full bg-white border mt-1 rounded shadow max-h-40 overflow-auto">
                    {multiOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={row.injuries.includes(option.value)}
                          onChange={() =>
                            handleOptionToggle(index, option.value)
                          }
                        />
                        <span>{option.label}</span>
                      </label>
                    ))}
                  </div>
                )}
              </td>

              {/* Add/Delete Buttons */}
              <td className="px-4 py-2 border text-center">
                <div className="flex justify-center items-center gap-x-2">
                  {index === rows.length - 1 && (
                    <button
                      type="button"
                      onClick={addRow}
                      className="green hover:bg-green-600 text-white font-bold py-1 px-3 rounded-full shadow-sm transition-all duration-200"
                      title="Add Row"
                    >
                      <span className="text-white text-xl">
                        <img
                          width="15"
                          height="15"
                          alt="icon"
                          src="/images/plus.png"
                          className="img-fluid u-image"
                        />
                      </span>
                    </button>
                  )}
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteRow(index)}
                      className="green hover:bg-red-600 text-white font-bold py-1 px-3 rounded-full shadow-sm transition-all duration-200"
                      title="Delete Row"
                    >
                      <span className="text-white text-xl">
                        <img
                          width="15"
                          height="15"
                          alt="icon"
                          src="/images/trash.png"
                          className="img-fluid u-image"
                        />
                      </span>
                    </button>
                  )}
                </div>
              </td>

              {/* <td className="px-4 py-2 border text-center space-x-2 justify">
                {index === rows.length - 1 && (
                  <button
                    type="button"
                    onClick={addRow}
                    className="iconBtn green hover:bg-green-600 text-white font-bold py-1 px-3 rounded-full shadow-sm transition-all duration-200"
                    title="Add Row"
                  >
                    +
                  </button>
                )}
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteRow(index)}
                    className="iconBtn orange hover:bg-red-600 text-white font-bold py-1 px-3 rounded-full shadow-sm transition-all duration-200"
                    title="Delete Row"
                  >
                    🗑
                  </button>
                )}
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MultiSelectTableForm;
