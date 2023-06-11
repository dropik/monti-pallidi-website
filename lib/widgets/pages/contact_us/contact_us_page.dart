import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/widgets/pages/footer.dart';

class ContactUsPage extends StatelessWidget {
  const ContactUsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: const [
        Column(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Footer(),
          ],
        ),
      ],
    );
  }
}
