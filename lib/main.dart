import 'package:flutter/material.dart';

import 'package:monti_pallidi_website/models/data.dart' as data;
import 'package:monti_pallidi_website/widgets/feed.dart';

void main() {
  runApp(const MainApp());
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData.light(useMaterial3: true),
      home: Feed(currentUser: data.user_0),
    );
  }
}
