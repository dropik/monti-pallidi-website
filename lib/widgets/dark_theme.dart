import 'package:flutter/material.dart';

class DarkTheme extends InheritedWidget {
  final ThemeData theme;

  const DarkTheme({
    super.key,
    required this.theme,
    required super.child,
  });

  static ThemeData? maybeOf(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<DarkTheme>()?.theme;
  }

  static ThemeData of(BuildContext context) {
    var theme = DarkTheme.maybeOf(context);
    assert(theme != null, 'Dark theme must be provided');
    return theme!;
  }

  @override
  bool updateShouldNotify(DarkTheme oldWidget) => theme != oldWidget.theme;
}
