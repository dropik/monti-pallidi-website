import 'package:flutter/material.dart';
import 'package:flutter_gen/gen_l10n/app_localizations.dart';
import 'package:flutter_web_plugins/url_strategy.dart';
import 'package:monti_pallidi_website/widgets/activities_page.dart';
import 'package:monti_pallidi_website/widgets/contact_us_page.dart';
import 'package:monti_pallidi_website/widgets/rifugio_page.dart';

void main() {
  usePathUrlStrategy();
  runApp(const MainApp());
}

class MainApp extends StatefulWidget {
  const MainApp({super.key});

  @override
  State<StatefulWidget> createState() => _MainAppState();
}

class GlobalStateProvider extends InheritedWidget {
  final Function(String? localeCode) setLocale;
  final Color seedColor;

  const GlobalStateProvider({
    super.key,
    required super.child,
    required this.setLocale,
    required this.seedColor,
  });

  static GlobalStateProvider of(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<GlobalStateProvider>()!;
  }

  @override
  bool updateShouldNotify(GlobalStateProvider oldWidget) {
    return setLocale != oldWidget.setLocale || seedColor != oldWidget.seedColor;
  }
}

class _MainAppState extends State<MainApp> {
  Locale? currentLocale;

  _setLocale(String? localeCode) {
    setState(() {
      if (localeCode == null) return;
      currentLocale = Locale(localeCode);
    });
  }

  @override
  Widget build(BuildContext context) {
    const Color seedColor = Color.fromARGB(255, 72, 45, 40);

    return GlobalStateProvider(
      setLocale: _setLocale,
      seedColor: seedColor,
      child: MaterialApp(
        theme: ThemeData.from(
          colorScheme: ColorScheme.fromSeed(seedColor: seedColor),
          useMaterial3: true,
        ),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        locale: currentLocale,
        initialRoute: '/rifugio',
        routes: {
          '/rifugio': (context) => const RifugioPage(),
          '/activities': (context) => const ActivitiesPage(),
          '/contactus': (context) => const ContactUsPage(),
        },
      ),
    );
  }
}
