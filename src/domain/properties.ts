/** Dates are ISO yyyy-mm-dd strings; money is whole MXN. */
export interface Lease {
  tenantName: string;
  phone?: string;
  email?: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  /** Day of month rent is due (1-31). */
  dueDay: number;
  deposit?: number;
}

export interface Apartment {
  id: string;
  name: string;
  address?: string;
  /** Present = occupied. Status is derived, never stored. */
  lease?: Lease;
}

export type ApartmentStatus = "occupied" | "vacant";
