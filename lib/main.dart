import 'package:flutter/material.dart';

import 'package:monti_pallidi_website/widgets/pages.dart';

void main() {
  runApp(const MainApp());
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData.light(useMaterial3: true),
      color: const Color.fromARGB(255, 72, 45, 40),
      home: const Pages(),
    );
  }
}
