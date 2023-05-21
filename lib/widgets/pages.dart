import 'package:flutter/material.dart';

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
      ),
    );
  }
}
