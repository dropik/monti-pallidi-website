import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';

class Pages extends StatelessWidget {
  const Pages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: const Text('Monti Pallidi'),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () {},
        label: const Text('Prenota ora'),
        icon: const Icon(Icons.bookmark_outline),
        backgroundColor: DarkTheme.of(context).colorScheme.primaryContainer,
        foregroundColor: DarkTheme.of(context).colorScheme.onPrimaryContainer,
      ),
    );
  }
}
