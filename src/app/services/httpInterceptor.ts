import {
  HttpEvent,
  HttpHandlerFn,
  HttpRequest,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, finalize, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { LoaderService } from './loader.service';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UnauthorizedDialogComponent } from '../shared/unauthorized-dialog/unauthorized-dialog.component';

let isUnauthorizedDialogOpen = false;

export function loggingInterceptor(
  request: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const loaderService = inject(LoaderService);
  const dialog = inject(MatDialog);
  const router = inject(Router);

  const token = sessionStorage.getItem('authToken');
  const skipLoader = request.headers.get('X-Skip-Loader') === 'true';

  if (!skipLoader) {
    loaderService.show();
  }

  if (token) {
    request = request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 403 && !isUnauthorizedDialogOpen) {
        isUnauthorizedDialogOpen = true;

        const dialogRef = dialog.open(UnauthorizedDialogComponent, {
          width: '400px',
          disableClose: true,
        });

        dialogRef.afterClosed().subscribe(() => {
          isUnauthorizedDialogOpen = false; // reset flag after close
          router.navigate(['/dashboard']);
        });
      }

      return throwError(() => error);
    }),
    finalize(() => {
      if (!skipLoader) {
        loaderService.hide();
      }
    })
  );
}
