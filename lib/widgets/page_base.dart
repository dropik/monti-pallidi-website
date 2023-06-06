import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/main.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';
import 'package:monti_pallidi_website/widgets/website_app_bar.dart';

class PageBase extends StatelessWidget {
  final List<Widget> children;

  const PageBase({
    super.key,
    required this.children,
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
        appBar: const WebsiteAppBar(),
        body: ListView(
          padding: const EdgeInsets.only(top: 0),
          children: children,
        ),
      ),
    );
  }
}
