// navigation/NavigationService.ts
import { createNavigationContainerRef, CommonActions, StackActions } from '@react-navigation/native';

export const navigationRef2 = createNavigationContainerRef<any>();

export function navigate(name: string, params?: object) {
  if (navigationRef2.isReady()) {
    navigationRef2.navigate(name as never, params as never);
  }
}

export function resetTo(name: string, params?: object) {
  if (navigationRef2.isReady()) {
    navigationRef2.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name, params }] })
    );
  }
}

export function replace(name: string, params?: object) {
  if (navigationRef2.isReady()) {
    navigationRef2.dispatch(StackActions.replace(name, params));
  }
}
