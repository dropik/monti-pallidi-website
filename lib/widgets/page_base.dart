import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:monti_pallidi_website/main.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';
import 'package:monti_pallidi_website/widgets/website_app_bar.dart';

class PageBase extends StatelessWidget {
  final GoRouterState state;
  final Widget child;

  const PageBase({
    super.key,
    required this.state,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return DarkTheme(
      theme: ThemeData.from(
        colorScheme: ColorScheme.fromSeed(
          seedColor: GlobalStateProvider.of(context).seedColor,
          brightness: Brightness.dark,
        ),
        useMaterial3: true,
      ),
      child: Scaffold(
        appBar: WebsiteAppBar(state: state),
        body: child,
      ),
    );
  }
}
