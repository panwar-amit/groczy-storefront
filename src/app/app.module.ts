import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AppRoutingModule } from '@spartacus/storefront';
import { GroczyModule } from './groczy/groczy.module';
import { SpartacusModule } from './spartacus/spartacus.module';

@NgModule({
  imports: [StoreModule.forRoot({}), AppRoutingModule, EffectsModule.forRoot([]), SpartacusModule, GroczyModule],
})
export class AppModule {}
