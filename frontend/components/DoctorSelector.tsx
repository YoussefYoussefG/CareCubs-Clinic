"use client";
import React, { Fragment, SetStateAction } from 'react';
import { Listbox, Transition } from '@headlessui/react';
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/20/solid';
import AvatarFallback from '@/components/AvatarFallback';
import { BASE_URL, getAuthHeaders } from '@/services/api';
import { formatFullName } from '@/utils/formatFuncs';
import { cn } from '@/utils/cn';

interface Doctor {
  title: string;
  link: string;
  thumbnail: string | null;
  numberOfReviews: number;
  avarageRating: number;
  id: number;
}

interface Appointment {
  id: number;
  parentId: number;
  doctorId: number;
  patientId: number;
  appointmentDate: string;
  From: string;
  To: string;
  isTaken: true;
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

const DoctorSelector = ({
  className,
  doctorList,
  message,
  selected,
  setSelected,
  setAppointments,
}: {
  className: string;
  doctorList: Doctor[] | undefined;
  message: string;
  selected: Doctor;
  setSelected: React.Dispatch<SetStateAction<Doctor>>;
  appointments: Appointment[];
  setAppointments: React.Dispatch<SetStateAction<Appointment[]>>;
}) => {
  async function fetchAppointmentList(selectedDrId: number) {
    try {
      const userId = localStorage.getItem('userId');
      const response = await fetch(
        `${BASE_URL}/get/doctor/appointments/table/${selectedDrId}/${userId}`,
        { headers: getAuthHeaders() }
      );
      if (!response.ok) return;
      const data = await response.json();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch doctor appointments:', err);
    }
  }

  const handleChangeDoctor = (newDoc: Doctor) => {
    setSelected(newDoc);
    fetchAppointmentList(newDoc.id);
  };

  return (
    <div className={cn('flex flex-wrap justify-start items-center gap-3', className)}>
      <Listbox value={selected} onChange={handleChangeDoctor}>
        {({ open }) => (
          <>
            <Listbox.Label className="flex text-sm font-semibold leading-6 text-slate-800">
              {message}
            </Listbox.Label>
            <div className="relative min-w-[240px]">
              <Listbox.Button className="relative w-full cursor-pointer rounded-lg bg-white py-2 pl-3 pr-10 text-left text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 focus:outline-none focus:ring-2 focus:ring-teal-500">
                <span className="flex items-center gap-2">
                  <AvatarFallback
                    src={selected.thumbnail}
                    alt={selected.title || 'Select doctor'}
                    name={selected.title}
                    width={40}
                    height={40}
                    iconSize="text-sm"
                    className="h-6 w-6 flex-shrink-0 rounded-full object-cover object-top text-[10px]"
                  />
                  {selected.id === 0 ? (
                    <span className="text-slate-500 text-sm">Please select a Doctor</span>
                  ) : (
                    <>
                      <span className="truncate font-medium text-sm">
                        {formatFullName(selected.title)}
                      </span>
                      <span className="ml-auto text-xs font-medium text-slate-600">
                        {selected.avarageRating}
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="#F59E0B"
                        className="w-3.5 h-3.5 flex-shrink-0"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-xs text-slate-400">
                        ({selected.numberOfReviews})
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
                  {doctorList?.map((person) => (
                    <Listbox.Option
                      key={person.id}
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
                              src={person.thumbnail}
                              alt={person.title}
                              name={person.title}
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
                              {formatFullName(person.title)}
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

export default React.memo(DoctorSelector);
