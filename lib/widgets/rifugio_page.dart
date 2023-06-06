import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/page_base.dart';

class RifugioPage extends StatelessWidget {
  final Function(String? localeCode) setLocale;
  final Color seedColor;

  const RifugioPage({
    super.key,
    required this.setLocale,
    required this.seedColor,
  });

  @override
  Widget build(BuildContext context) {
    return PageBase(
      setLocale: setLocale,
      seedColor: seedColor,
      children: const [],
    );
  }
}
