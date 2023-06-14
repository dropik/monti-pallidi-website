import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

class AdaptiveGallery extends StatelessWidget {
  final Widget child1;
  final Widget child2;
  final Widget child3;

  const AdaptiveGallery({
    super.key,
    required this.child1,
    required this.child2,
    required this.child3,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;
    if (!isMobile) {
      return Row(
        mainAxisSize: MainAxisSize.max,
        children: [
          Expanded(
            flex: 2,
            child: child1,
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 1,
            child: Column(
              children: [
                Expanded(
                  flex: 1,
                  child: child2,
                ),
                const SizedBox(height: 8),
                Expanded(
                  flex: 1,
                  child: child3,
                ),
              ],
            ),
          ),
        ],
      );
    } else {
      return ListView(
        scrollDirection: Axis.horizontal,
        children: [
          child1,
          const SizedBox(width: 8),
          child2,
          const SizedBox(width: 8),
          child3,
        ],
      );
    }
  }
}
