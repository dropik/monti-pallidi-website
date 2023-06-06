import 'package:flutter/widgets.dart';

class LocaleManager extends InheritedWidget {
  final Function(String? localeCode) updateLocale;

  const LocaleManager({
    super.key,
    required super.child,
    required this.updateLocale,
  });

  @override
  bool updateShouldNotify(LocaleManager oldWidget) =>
      updateLocale != oldWidget.updateLocale;

  static LocaleManager? of(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<LocaleManager>();
}
