"use client";
import React, { Fragment, SetStateAction } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';
import AvatarFallback from '@/components/AvatarFallback';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatFullName, formatName } from '@/utils/formatFuncs';
import { cn } from '@/utils/cn';

interface PatientObj {
  parentPic: string | null;
  patientFirstName: string;
  patientLastName: string;
  parentFirstName: string;
  parentLastName: string;
  patientId: number;
}

interface Patient {
  id: number;
  age: number;
  firstName: string;
  lastName: string;
  parentFirstName: string;
  parentLastName: string;
  parentPhoneNumber: string;
  gender: string;
  parentId: number;
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const PatientSelector = ({
  className,
  patientList,
  message,
  selected,
  setCurrentPatient,
  setSelected,
}: {
  className: string;
  patientList: PatientObj[] | undefined;
  message: string;
  selected: PatientObj;
  setCurrentPatient: React.Dispatch<SetStateAction<Patient | undefined>>;
  setSelected: React.Dispatch<SetStateAction<PatientObj>>;
}) => {
  async function fetchCurrentPatient(patientId: number) {
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(
        `${BASE_URL}/patient/${patientId}/${userId}`,
        { headers: getAuthHeaders() }
      );
      if (!response.ok) return;
      const data = await response.json();
      setCurrentPatient(data);
    } catch (err) {
      console.error('Failed to fetch patient:', err);
    }
  }

  const handleChangePatient = (newPatient: PatientObj) => {
    setSelected(newPatient);
    fetchCurrentPatient(newPatient.patientId);
  };

  return (
    <div className={cn('flex flex-wrap justify-start items-center gap-3', className)}>
      <Listbox value={selected} onChange={handleChangePatient}>
        {({ open }) => (
          <>
            <Listbox.Label className="flex text-sm font-semibold leading-6 text-slate-800">
              {message}
            </Listbox.Label>
            <div className="relative min-w-[240px]">
              <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white py-2 pl-3 pr-10 text-left text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <span className="flex items-center gap-2">
                  <AvatarFallback
                    src={selected.parentPic}
                    alt={selected.patientFirstName || 'Select patient'}
                    name={`${selected.patientFirstName} ${selected.patientLastName}`.trim()}
                    width={40}
                    height={40}
                    iconSize="text-sm"
                    className="h-6 w-6 flex-shrink-0 rounded-full object-cover object-top text-[10px]"
                  />
                  {selected.patientId === 0 ? (
                    <span className="text-slate-500 text-sm">Please select a Patient</span>
                  ) : (
                    <>
                      <span className="truncate font-medium text-sm">
                        {formatName(selected.patientFirstName)}
                      </span>
                      <span className="text-xs text-slate-500 truncate">
                        ({formatFullName(`${selected.parentFirstName} ${selected.parentLastName}`)})
                      </span>
                    </>
                  )}
                </span>
                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                  <ChevronUpDownIcon className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </span>
              </Listbox.Button>

              <Transition
                show={open}
                as={Fragment}
                leave="transition ease-in duration-100"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-lg bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  {patientList?.map((person) => (
                    <Listbox.Option
                      key={person.patientId}
                      className={({ active }) =>
                        classNames(
                          active ? 'bg-teal-600 text-white' : 'text-slate-900',
                          'relative cursor-pointer select-none py-2 pl-3 pr-9'
                        )
                      }
                      value={person}
                    >
                      {({ selected: isSelected, active }) => (
                        <>
                          <div className="flex items-center gap-2">
                            <AvatarFallback
                              src={person.parentPic}
                              alt={person.patientFirstName}
                              name={`${person.patientFirstName} ${person.patientLastName}`.trim()}
                              width={40}
                              height={40}
                              iconSize="text-sm"
                              className="h-6 w-6 flex-shrink-0 rounded-full object-cover object-top text-[10px]"
                            />
                            <span
                              className={classNames(
                                isSelected ? 'font-semibold' : 'font-normal',
                                'block truncate'
                              )}
                            >
                              {formatName(person.patientFirstName)} (
                              {formatFullName(`${person.parentFirstName} ${person.parentLastName}`)})
                            </span>
                          </div>

                          {isSelected && (
                            <span
                              className={classNames(
                                active ? 'text-white' : 'text-teal-600',
                                'absolute inset-y-0 right-0 flex items-center pr-3'
                              )}
                            >
                              <CheckIcon className="h-4 w-4" aria-hidden="true" />
                            </span>
                          )}
                        </>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </div>
          </>
        )}
      </Listbox>
    </div>
  );
};

export default React.memo(PatientSelector);
