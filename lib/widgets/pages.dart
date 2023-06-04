import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/website_app_bar.dart';

class Pages extends StatelessWidget {
  const Pages({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: const WebsiteAppBar(),
      extendBodyBehindAppBar: true,
      body: ListView(
        padding: const EdgeInsets.only(top: 0),
        children: const [],
      ),
    );
  }
}
