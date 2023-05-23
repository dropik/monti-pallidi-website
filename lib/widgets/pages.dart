import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/dark_theme.dart';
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
        children: [
          Container(
            decoration: const BoxDecoration(
                image: DecorationImage(
                    image: AssetImage("background_main_1_fhd.png"),
                    fit: BoxFit.cover,
                    colorFilter: ColorFilter.mode(
                        Color.fromARGB(255, 71, 71, 71), BlendMode.hardLight))),
            height: MediaQuery.of(context).size.height,
          )
        ],
      ),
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
