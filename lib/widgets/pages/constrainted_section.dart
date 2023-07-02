import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

class ConstraintedSection extends StatelessWidget {
  final Widget child;

  const ConstraintedSection({
    super.key,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    final mediaQuery = MediaQuery.of(context);

    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(
          maxWidth: 2500,
        ),
        child: Padding(
          padding: !mediaQuery.isMobile
              ? const EdgeInsets.symmetric(horizontal: 32, vertical: 12)
              : const EdgeInsets.all(12),
          child: child,
        ),
      ),
    );
  }
}
