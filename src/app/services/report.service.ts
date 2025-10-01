import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../models/user.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class reportService {
  constructor(private http: HttpClient) {}

  getAllInspections(
    plateNumber?: string,
    date?: string,
    user?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (plateNumber?.trim()) {
      params = params.set('plate', plateNumber.trim());
    }

    if (date?.trim()) {
      params = params.set('date', date.trim());
    }

    if (user?.trim()) {
      params = params.set('user', user.trim());
    }

    const url = `${environment.apiUrl}/api/inspections`;
    return this.http.get(url, { params });
  }

  getInspectionsById(id: any): Observable<any> {
    return this.http.get(environment.apiUrl + `/api/inspections/${id}`);
  }

  getAllMaintenance(
    startDate?: string,
    endDate?: string,
    assetNumber?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }

    if (endDate?.trim()) {
      params = params.set('finish_date', endDate.trim());
    }

    if (assetNumber?.trim()) {
      params = params.set('asset_number', assetNumber.trim());
    }

    const url = `${environment.apiUrl}/api/heavy-vehicle-service-inspection-records`;
    return this.http.get(url, { params });
  }

  getMaintenanceById(id: any): Observable<any> {
    return this.http.get(
      environment.apiUrl + `/api/heavy-vehicle-service-inspection-records/${id}`
    );
  }

  getAllMonthly(
    date?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (date?.trim()) {
      params = params.set('date', date.trim());
    }

    const url = `${environment.apiUrl}/api/monthly-asset-verifications`;
    return this.http.get(url, { params });
  }

  getMonthlyById(id: any): Observable<any> {
    return this.http.get(
      environment.apiUrl + `/api/monthly-asset-verifications/${id}`
    );
  }

  getAllJobcard(
    date?: string,
    assetNumber?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (date?.trim()) {
      params = params.set('date', date.trim());
    }

    if (assetNumber?.trim()) {
      params = params.set('asset_number', assetNumber.trim());
    }

    const url = `${environment.apiUrl}/api/job-cards`;
    return this.http.get(url, { params });
  }

  getAllJobcardById(id: any): Observable<any> {
    return this.http.get(environment.apiUrl + `/api/job-cards/${id}`);
  }

  getAllWorkOrder(
    date?: string,
    assetNumber?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (date?.trim()) {
      params = params.set('date', date.trim());
    }

    if (assetNumber?.trim()) {
      params = params.set('asset_number', assetNumber.trim());
    }

    const url = `${environment.apiUrl}/api/work-orders`;
    return this.http.get(url, { params });
  }

  getAllSchedulers(
    date?: string,
    assetNumber?: string,
    driver?: string,
    page: number = 1,
    pageSize: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('page-size', pageSize.toString());

    if (date?.trim()) {
      params = params.set('date', date.trim());
    }

    if (assetNumber?.trim()) {
      params = params.set('asset_number', assetNumber.trim());
    }

    if (driver?.trim()) {
      params = params.set('user', driver.trim());
    }
    const url = `${environment.apiUrl}/api/schedulers`;
    return this.http.get(url, { params });
  }

  downloadInspectionSignature(id: any) {
    return this.http.get(
      environment.apiUrl + `/api/inspections/${id}/signature/download`,
      {
        responseType: 'blob',
      }
    );
  }

  downloadInspectionPhoto(id: any) {
    return this.http.get(
      environment.apiUrl + `/api/inspections/photos/${id}/download`,
      {
        responseType: 'blob',
      }
    );
  }

  downloadMaintenanceSignature(id: any) {
    return this.http.get(
      environment.apiUrl +
        `/api/heavy-vehicle-service-inspection-records/${id}/signature/download`,
      {
        responseType: 'blob',
      }
    );
  }

  saveInspectionForm(id: any, formData: any): Observable<any> {
    return this.http.post(
      environment.apiUrl + '/api/inspections/' + id,
      formData
    );
  }

  saveMaintenanceForm(id: any, formData: any): Observable<any> {
    return this.http.post(
      environment.apiUrl +
        '/api/heavy-vehicle-service-inspection-records/' +
        id,
      formData
    );
  }

  saveAssetVerification(id: unknown, formData: any): Observable<any> {
    return this.http.put(
      environment.apiUrl + '/api/monthly-asset-verifications/' + id,
      formData
    );
  }

  saveWorkOrder(id: any, data: FormData): Observable<any> {
    return this.http.put(environment.apiUrl + '/api/work-orders/' + id, data);
  }

  saveScheduler(id: any, data: any): Observable<any> {
    return this.http.put(environment.apiUrl + '/api/schedulers/' + id, data);
  }

  getInspectionByVehicleId(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      environment.apiUrl +
        '/api/inspections/vehicle/' +
        id +
        `?page=${page}&page-size=${pageSize}`
    );
  }

  getMaintenanceByAssetId(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/heavy-vehicle-service-inspection-records/asset/${id}?page=${page}&page-size=${pageSize}`
    );
  }

  getJobCardByAssetId(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/job-cards/asset/${id}?page=${page}&page-size=${pageSize}`
    );
  }

  getMonthlyAssetVerification(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/monthly-asset-verifications/asset/${id}?page=${page}&page-size=${pageSize}`
    );
  }

  getWorkOrderByAssetId(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/work-orders/asset/${id}?page=${page}&page-size=${pageSize}`
    );
  }

  getSchedulerByAssetId(
    id: string,
    page: number,
    pageSize: number
  ): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/schedulers/asset/${id}?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyInspections(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/inspections/today?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyMaintenance(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/heavy-vehicle-service-inspection-records/today?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyMonthlyAsset(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/monthly-asset-verifications/today?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyJobCard(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/job-cards/today?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyWorkOrder(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/work-orders/today?page=${page}&page-size=${pageSize}`
    );
  }

  getDailyScheduler(page: number, pageSize: number): Observable<any> {
    return this.http.get(
      `${environment.apiUrl}/api/schedulers/today?page=${page}&page-size=${pageSize}`
    );
  }

  getPrestartExcel(
    startDate: string,
    endDate: string,
    plate: string,
    driver: string
  ): Observable<any> {
    let params = new HttpParams();

    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }

    if (endDate?.trim()) {
      params = params.set('end_date', endDate.trim());
    }

    if (plate?.trim()) {
      params = params.set('plate', plate.trim());
    }
    if (driver?.trim()) {
      params = params.set('driver', plate.trim());
    }
    return this.http.get(`${environment.apiUrl}/api/inspections/export`, {
      responseType: 'blob',
      params,
    });
  }

  getMaintenanceExcel(
    startDate: string,
    endDate: string,
    assetNumber: string
  ): Observable<any> {
    let params = new HttpParams();

    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }

    if (endDate?.trim()) {
      params = params.set('finish_date', endDate.trim());
    }

    if (assetNumber?.trim()) {
      params = params.set('obu_id', assetNumber.trim());
    }

    return this.http.get(
      `${environment.apiUrl}/api/heavy-vehicle-service-inspection-records/export`,
      {
        responseType: 'blob',
        params,
      }
    );
  }

  getJobCardExcel(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/api`, {
      responseType: 'blob',
    });
  }

  getMonthlyAssetExcel(startDate: string): Observable<any> {
    let params = new HttpParams();
    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }

    return this.http.get(
      `${environment.apiUrl}/api/monthly-asset-verifications/export`,
      {
        responseType: 'blob',
        params,
      }
    );
  }

  getWorkOrderExcel(startDate: string, assetId: string): Observable<any> {
    let params = new HttpParams();
    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }
    if (assetId?.trim()) {
      params = params.set('asset_id', assetId.trim());
    }
    return this.http.get(`${environment.apiUrl}/api/work-orders/export`, {
      responseType: 'blob',
      params,
    });
  }

  getSchedulerExcel(
    startDate: string,
    driverName: string,
    assetNumber: string
  ): Observable<any> {
    let params = new HttpParams();
    if (startDate?.trim()) {
      params = params.set('start_date', startDate.trim());
    }
    if (driverName?.trim()) {
      params = params.set('driver_name', driverName.trim());
    }
    if (assetNumber?.trim()) {
      params = params.set('asset_number', assetNumber.trim());
    }
    return this.http.get(`${environment.apiUrl}/api/schedulers/export`, {
      responseType: 'blob',
      params,
    });
  }
}
