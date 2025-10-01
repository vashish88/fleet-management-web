import { TestBed } from '@angular/core/testing';

import { ModalService } from './modal.service';
import { beforeEach, describe, it } from 'node:test';

describe('ModalService', () => {
  let service: ModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModalService);
  });

  it('should be created', () => {});
});
